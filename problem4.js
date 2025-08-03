/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
var firstsign = fileName[0];
var pdf = fileName.slice(-4);
var docx = fileName.slice(-5);
if (firstsign === '#' || pdf === '.pdf' || docx === '.docx') {
    console.log("Store");
} 
else {
    console.log("Delete");
}
