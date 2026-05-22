document.querySelectorAll(".tree li").forEach(function(e){if(e.querySelector("ul")){var t=document.createElement("span");t.append(e.firstChild),e.prepend(t)}}),document.querySelector(".tree").addEventListener("click",function(e){if("SPAN"===e.target.tagName){var t=e.target.nextElementSibling;t.hidden=!t.hidden}});
//# sourceMappingURL=index.278192a4.js.map
