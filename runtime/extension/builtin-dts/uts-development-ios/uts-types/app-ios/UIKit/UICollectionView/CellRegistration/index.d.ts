import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

export namespace UICollectionView{
    export class CellRegistration<Cell, Item>{
        /**
         * Creates a cell registration with the specified registration handler and nib file.
         * @paramLabel handler
         */
        constructor<Cell, Item>(handler: (param0: [Cell, Foundation.IndexPath, Item])=> void);
        /**
         * Creates a cell registration with the specified registration handler and nib file.
         * @paramLabel cellNib
         * @paramLabel handler
         */
        constructor<Cell, Item>(cellNib: UIKit.UINib, handler: (param0: [Cell, Foundation.IndexPath, Item])=> void);
    }
}