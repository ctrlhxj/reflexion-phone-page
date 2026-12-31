function r(t){if(/^±?0(\.0+)?%$/.test(t))return"flat";if(t.startsWith("+"))return"up";if(t.startsWith("−")||t.startsWith("-"))return"down"}export{r as t};
