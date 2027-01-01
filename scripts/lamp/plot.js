// A compact polygon test for explicitly estimated non-rectangular hall plots.
// Coordinates are model-local metres (world X/Z); margin measured to actual edges.
export function plotContains(r,u,v,pad=0){
 let inside=false;const pad2=pad*pad;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [ax,az]=r[j],[bx,bz]=r[i];const dx=bx-ax,dz=bz-az,len=dx*dx+dz*dz;
  if(len>0){const t=Math.max(0,Math.min(1,((u-ax)*dx+(v-az)*dz)/len));const qx=u-ax-t*dx,qz=v-az-t*dz;if(qx*qx+qz*qz<=pad2+1e-9)return true}
  if((az>v)!==(bz>v)&&u<(bx-ax)*(v-az)/(bz-az)+ax)inside=!inside;
 }
 return inside;
}