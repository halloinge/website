import{k as c}from"./index-B9JGrc4M.js";/**
 * @license @tabler/icons-react v3.60.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=[["path",{d:"M5.039 5.062a7 7 0 0 0 9.91 9.89m1.584 -2.434a7 7 0 0 0 -9.038 -9.057",key:"svg-0"}],["path",{d:"M3 3l18 18",key:"svg-1"}]],f=c("outline","search-off","SearchOff",i);function r(e){return e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/ß/g,"ss")}function u(e){return r(e).split(/\s+/).filter(Boolean)}function p(e,o,...t){const a=o.toLowerCase().normalize("NFD").replace(/([aou])\u0308/g,"$1e"),n=r([o,a,...t].join(" "));return e.every(s=>n.includes(s))}export{f as I,p as m,u as s};
