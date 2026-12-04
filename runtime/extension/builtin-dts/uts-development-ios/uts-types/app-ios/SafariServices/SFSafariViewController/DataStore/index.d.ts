import * as ObjectiveC from 'ObjectiveC';
import * as SafariServices from 'SafariServices';

export namespace SFSafariViewController{
    export class DataStore extends ObjectiveC.NSObject{
        static default: SafariServices.SFSafariViewController.DataStore
        /**
         * @paramLabel completionHandler
         */
        clearWebsiteData(completionHandler: (param0: void)=> void): void;
        clearWebsiteData(): void;
    }
}