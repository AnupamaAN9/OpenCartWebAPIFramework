
import XlSX  from 'xlsx';

export class ExcelHelper{

    static readExcel(filePath: string, sheetName?:string){
    const  workbook = XlSX.readFile(filePath);
    const sheet =workbook.Sheets[sheetName || workbook.SheetNames[0]]
    return XlSX.utils.sheet_to_json<Record<string,string>>(sheet)

    }


}