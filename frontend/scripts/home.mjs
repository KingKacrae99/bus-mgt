import firstVisit from "./utils.mjs";
import { displaySideBar } from "./utils.mjs";

const mediaQuery = window.matchMedia("min-width:768px");

firstVisit()
displaySideBar(mediaQuery)