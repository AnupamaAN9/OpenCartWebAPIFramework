
import fs from "fs";
import { parse } from 'csv-parse/sync';

export class CsvHelper{

    static resdCsv(filepath: string) : Record<string,string>[]{
        return parse(fs.readFileSync(filepath,'utf-8'),{
            columns :true, //furst raw as header
            skip_empty_lines :true ,
            trim:true, //trim spaces
            }) as Record<string,string>[];
    }
}