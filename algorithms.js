(function(root){
function trace(kind,input,target){
const a=input.slice(),frames=[];let comparisons=0;
const add=(message,active=[],found=-1)=>frames.push({array:a.slice(),message,active,found,comparisons});
const compare=(i,j)=>{comparisons++;add('Compare '+a[i]+' and '+a[j],[i,j]);};
const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];add('Swap positions '+i+' and '+j,[i,j]);};
if(kind==='binary')a.sort((x,y)=>x-y);
add(kind==='binary'?'Sorted input for binary search.':'Initial array.');
if(kind==='bubble'){for(let end=a.length-1;end>0;end--){let changed=false;for(let j=0;j<end;j++){compare(j,j+1);if(a[j]>a[j+1]){swap(j,j+1);changed=true}}if(!changed)break}}
else if(kind==='selection'){for(let i=0;i<a.length-1;i++){let m=i;for(let j=i+1;j<a.length;j++){compare(m,j);if(a[j]<a[m])m=j}if(m!==i)swap(i,m)}}
else if(kind==='insertion'){for(let i=1;i<a.length;i++){let j=i;while(j>0){compare(j-1,j);if(a[j-1]<=a[j])break;swap(j-1,j);j--}}}
else if(kind==='linear'||kind==='binary'){let lo=0,hi=a.length-1;while(lo<=hi){let i=kind==='linear'?lo:Math.floor((lo+hi)/2);comparisons++;add('Compare target '+target+' with '+a[i],[i]);if(a[i]===target){add('Found at index '+i,[],i);return frames}if(kind==='linear'||a[i]<target)lo=i+1;else hi=i-1}add('Target not found.');return frames}
else throw Error('Unknown algorithm');
add('Sorting complete.');return frames
}
const api={trace};if(typeof module!=='undefined')module.exports=api;else root.AlgoLens=api;
})(globalThis);