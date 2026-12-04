import List from '../../java/util/List';
import PrintDocumentAdapter from '../../android/print/PrintDocumentAdapter';
import Class from '../../java/lang/Class';
import PrintJob from '../../android/print/PrintJob';
import PrintAttributes from '../../android/print/PrintAttributes';
export default class PrintManager {
    public static class: Class<PrintManager>;
    public constructor();
    public print(param0: string, param1: PrintDocumentAdapter, param2: PrintAttributes): PrintJob;
    public getPrintJobs(): List<any>;
}
