export namespace UIPrinter{
    /**
     * Constants that specify the cutter behavior of a roll-fed printer.
     */
    export enum CutterBehavior{
        noCut,
        printerDefault,
        cutAfterEachPage,
        cutAfterEachCopy,
        cutAfterEachJob,
    }
}