"use strict";
console.log("Bài 1: ");
var WeekDays;
(function (WeekDays) {
    WeekDays["monday"] = "Th\u1EE9 Hai";
    WeekDays["tuesday"] = "Th\u1EE9 Ba";
    WeekDays["wednesday"] = "Th\u1EE9 T\u01B0";
    WeekDays["thursday"] = "Th\u1EE9 N\u0103m";
    WeekDays["friday"] = "Th\u1EE9 S\u00E1u";
    WeekDays["saturday"] = "Th\u1EE9 B\u1EA3y";
    WeekDays["sunday"] = "Ch\u1EE7 Nh\u1EADt";
})(WeekDays || (WeekDays = {}));
for (const day in WeekDays) {
    console.log(WeekDays[day]);
}
