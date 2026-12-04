import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UICollectionView{
    export class SupplementaryRegistration<Supplementary>{
        /**
         * Creates a supplementary registration for the specified element kind with a registration handler and nib file.
         * @paramLabel elementKind
         * @paramLabel handler
         */
        constructor<Supplementary>(elementKind: Swift.String, handler: (param0: [Supplementary, Swift.String, Foundation.IndexPath])=> void);
        /**
         * Creates a supplementary registration for the specified element kind with a registration handler and nib file.
         * @paramLabel supplementaryNib
         * @paramLabel elementKind
         * @paramLabel handler
         */
        constructor<Supplementary>(supplementaryNib: UIKit.UINib, elementKind: Swift.String, handler: (param0: [Supplementary, Swift.String, Foundation.IndexPath])=> void);
    }
}