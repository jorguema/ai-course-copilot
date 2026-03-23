import{j as s,r as n}from"./index-C0Dye5wC.js";function b({children:e}){return s.jsx("div",{className:"min-h-screen bg-zinc-950",children:s.jsx("div",{className:"mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8",children:e})})}function w({title:e,subtitle:t,description:o}){return s.jsxs("section",{className:"mb-12",children:[s.jsx("h1",{className:"text-4xl font-bold text-zinc-50",children:e}),t&&s.jsx("p",{className:"mt-2 text-xl text-zinc-400",children:t}),o&&s.jsx("p",{className:"mt-4 text-base text-zinc-300",children:o})]})}/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),l=(...e)=>e.filter((t,o,i)=>!!t&&i.indexOf(t)===o).join(" ");/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=n.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:o=2,absoluteStrokeWidth:i,className:a="",children:r,iconNode:c,...g},d)=>n.createElement("svg",{ref:d,...h,width:t,height:t,stroke:e,strokeWidth:i?Number(o)*24/Number(t):o,className:l("lucide",a),...g},[...c.map(([p,u])=>n.createElement(p,u)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=(e,t)=>{const o=n.forwardRef(({className:i,...a},r)=>n.createElement(m,{ref:r,iconNode:t,className:l(`lucide-${f(e)}`,i),...a}));return o.displayName=`${e}`,o},k=[{id:"1",title:"How to Fry Potatoes",slug:"fry-potatoes",description:"Master the fundamentals of properly frying potatoes for the perfect tortilla base.",lessons:[{id:"1.1",title:"Selecting and Preparing Your Potatoes",slug:"selecting-preparing-potatoes",description:"Learn how to choose the right potatoes and prepare them for frying."},{id:"1.2",title:"The Frying Process",slug:"frying-process",description:"Understand the optimal temperature, timing, and technique for frying potatoes."},{id:"1.3",title:"Adding Onions and Final Seasoning",slug:"onions-seasoning",description:"Add the perfect ratio of onions and seasonings to complete your fried potatoes."}]},{id:"2",title:"How to Prepare the Eggs",slug:"prepare-eggs",description:"Learn the essential techniques for selecting and preparing eggs for your tortilla.",lessons:[{id:"2.1",title:"Selecting and Beating Eggs",slug:"selecting-beating-eggs",description:"Discover how to choose fresh eggs and achieve the perfect egg mixture for binding."},{id:"2.2",title:"Combining Potatoes and Eggs",slug:"combining-potatoes-eggs",description:"Master the technique of folding potatoes into eggs to create a uniform mixture."}]},{id:"3",title:"How to Assemble and Cook the Tortilla",slug:"assemble-cook-tortilla",description:"Complete your tortilla with expert assembly and cooking techniques.",lessons:[{id:"3.1",title:"Cooking the Base and Bottom Half",slug:"cooking-base-bottom-half",description:"Learn how to establish a perfect golden base and cook the bottom half of your tortilla."},{id:"3.2",title:"The Flip: Transferring with a Plate",slug:"flip-transfer-plate",description:"Master the technique of flipping your tortilla using a plate for a beautiful presentation."},{id:"3.3",title:"Final Cooking and Rest",slug:"final-cooking-rest",description:"Complete your tortilla with final cooking and proper resting time for best results."}]}];export{b as M,w as a,y as c,k as m};
