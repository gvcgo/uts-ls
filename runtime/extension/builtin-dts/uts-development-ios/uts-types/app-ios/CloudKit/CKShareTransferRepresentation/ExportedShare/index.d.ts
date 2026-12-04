import * as CoreTransferable from 'CoreTransferable';
import * as CloudKit from 'CloudKit';

export namespace CKShareTransferRepresentation{
    /**
     * An intermediate structure that returns an existing share or prepares a new one if it doesn’t exist.
     */
    export class ExportedShare<Item>{
        /**
         * Creates a share when the system calls the specified handler.
         * @paramLabel container
         * @paramLabel allowedSharingOptions
         * @paramLabel preparationHandler
         */
        static prepareShare<Item>(container: CloudKit.CKContainer, allowedSharingOptions: CloudKit.CKAllowedSharingOptions, preparationHandler: (param0: void)=> CloudKit.CKShare): CloudKit.CKShareTransferRepresentation;
        /**
         * Allows the user to view or make modifications to the share settings.
         * @paramLabel _
         * @paramLabel container
         * @paramLabel allowedSharingOptions
         */
        static existing<Item>(param1: CloudKit.CKShare, container: CloudKit.CKContainer, allowedSharingOptions: CloudKit.CKAllowedSharingOptions): CloudKit.CKShareTransferRepresentation;
        /**
         * The representation the system uses to import and export the item.
         */
        static transferRepresentation: some
    }
}