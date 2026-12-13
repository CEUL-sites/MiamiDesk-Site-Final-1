"""Append warm wood limbs to the existing Miami Desk rig without altering its meshes or clips."""
import json, math, struct, sys
from pathlib import Path
src, target = map(Path, sys.argv[1:3])
old = src.read_bytes()
jslen = struct.unpack_from("<I", old, 12)[0]
g = json.loads(old[20:20+jslen])
b = bytearray(old[28+jslen:28+jslen+g["buffers"][0]["byteLength"]])
def add_array(rows, n, vtype, target=None, bounds=False):
    while len(b) % 4: b.append(0)
    offset = len(b)
    rows = [tuple(row) for row in rows]
    for row in rows: b.extend(struct.pack("<" + "f"*n, *row))
    view = {"buffer":0, "byteOffset":offset, "byteLength":len(b)-offset}
    if target: view["target"]=target
    g["bufferViews"].append(view)
    a = {"bufferView":len(g["bufferViews"])-1, "componentType":5126, "count":len(rows), "type":vtype}
    if bounds:
        a["min"]=[min(r[i] for r in rows) for i in range(n)]
        a["max"]=[max(r[i] for r in rows) for i in range(n)]
    g["accessors"].append(a)
    return len(g["accessors"])-1
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,q): return tuple(x*q for x in a)
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def norm(a): return mul(a,1/math.sqrt(sum(x*x for x in a)))
def material(name,color):
    g["materials"].append({"name":name,"doubleSided":True,"pbrMetallicRoughness":{"baseColorFactor":[*color,1],"roughnessFactor":.91,"metallicFactor":0}})
    return len(g["materials"])-1
bark=[material("Branch bark · "+str(i),c) for i,c in enumerate([(0.24,.105,.043),(.32,.147,.066),(.185,.075,.028),(.285,.123,.051)])]
grain=material("Warm cut wood",(.43,.227,.098))
ring=material("Wood growth ring",(.27,.115,.045))
root=next(i for i,n in enumerate(g["nodes"]) if n.get("name")=="HouseBot_Root")
def limb(name, origin, segments):
    buckets={}
    def triangle(mat,a,c,d):
        p,n=buckets.setdefault(mat,([],[]))
        ns=norm(cross(sub(c,a),sub(d,a)))
        p.extend((a,c,d)); n.extend((ns,ns,ns))
    def branch(a, end, r0,r1, tip):
        direction=norm(sub(end,a)); u=norm(cross(direction,(0,0,1))); v=cross(direction,u)
        sides=9
        def rim(center,r):
            out=[]
            for j in range(sides):
                th=2*math.pi*j/sides
                out.append(add(center,mul(add(mul(u,math.cos(th)),mul(v,math.sin(th))),r*[1,.93,1.04,.97,1.0,1.08,.96,1.01,.92][j])))
            return out
        rings=[rim(a,r0),rim(add(a,mul(sub(end,a),.56)),.54*(r0+r1)),rim(end,r1)]
        for j in range(sides):
            nxt=(j+1)%sides
            mat=bark[[0,1,1,3,2,2,3,0,1][j]]
            for lower,upper in zip(rings,rings[1:]):
                triangle(mat,lower[j],lower[nxt],upper[j])
                triangle(mat,lower[nxt],upper[nxt],upper[j])
        toe=rings[-1]
        if tip:
            mid=rim(end,r1*.65); inner=rim(end,r1*.5)
            for outer,inside,mat in [(toe,mid,grain),(mid,inner,ring)]:
                for j in range(sides):
                    k=(j+1)%sides
                    triangle(mat,outer[j],outer[k],inside[j]); triangle(mat,outer[k],inside[k],inside[j])
            toe=inner
        for j in range(sides):
            triangle(grain,end,toe[j],toe[(j+1)%sides])
    for segment in segments: branch(*segment)
    primitives=[]
    for mat,(p,n) in buckets.items():
        primitives.append({"attributes":{"POSITION":add_array(p,3,"VEC3",34962,True),"NORMAL":add_array(n,3,"VEC3",34962)},"material":mat})
    g["meshes"].append({"name":name,"primitives":primitives})
    g["nodes"].append({"name":name,"mesh":len(g["meshes"])-1,"translation":origin})
    i=len(g["nodes"])-1
    g["nodes"][root]["children"].append(i)
    return i
right=None
for side,label in [(1,"Right"),(-1,"Left")]:
    def m(x,y,z): return (x*side,y,z)
    a=limb("WoodArm_"+label,m(.225,.432,.055),[
        (m(0,0,0),m(.082,-.034,.024),.036,.029,False),
        (m(.060,-.027,.018),m(.158,-.074,.042),.031,.020,True),
        (m(.099,-.044,.027),m(.132,-.023,.043),.015,.010,True)])
    limb("WoodLeg_"+label,m(.126,.263,.083),[
        (m(0,0,0),m(.018,-.133,.008),.041,.033,True),
        (m(.014,-.118,-.003),m(.026,-.132,.068),.035,.030,True)])
    if side==1: right=a
greet=next(a for a in g["animations"] if a["name"]=="Greet")
times=[0,.35,.68,.92,1.18,1.4,1.67,2]
angles=[0,68,82,61,83,56,20,0]
rots=[(0,0,math.sin(math.radians(t)/2),math.cos(math.radians(t)/2)) for t in angles]
greet["samplers"].append({"input":add_array([(t,) for t in times],1,"SCALAR",bounds=True),"output":add_array(rots,4,"VEC4"),"interpolation":"LINEAR"})
greet["channels"].append({"sampler":len(greet["samplers"])-1,"target":{"node":right,"path":"rotation"}})
g["buffers"][0]["byteLength"]=len(b)
while len(b)%4:b.append(0)
j=json.dumps(g,separators=(",",":"),ensure_ascii=True).encode()
j+=b" "*((-len(j))%4)
target.write_bytes(struct.pack("<4sII",b"glTF",2,28+len(j)+len(b))+struct.pack("<I4s",len(j),b"JSON")+j+struct.pack("<I4s",len(b),b"BIN\0")+b)
