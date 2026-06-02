
function printPage() {
    window.print();
}
function downloadExcel() {
    let table = document.getElementById("employeeTable").outerHTML;

    let dataType = 'application/vnd.ms-excel';
    let blob = new Blob([table], { type: dataType });

    let url = window.URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "employee_data.xls";
    a.click();
}