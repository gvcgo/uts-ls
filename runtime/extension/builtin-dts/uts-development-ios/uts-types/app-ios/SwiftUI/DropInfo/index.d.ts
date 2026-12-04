import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class DropInfo{
    location: CoreFoundation.CGPoint
    /**
     * @paramLabel to
     */
    hasItemsConforming(to: UniformTypeIdentifiers.UTType[]): Swift.Bool;
    /**
     * @paramLabel for
     */
    itemProviders(_for: UniformTypeIdentifiers.UTType[]): Foundation.NSItemProvider[];
    /**
     * @paramLabel to
     */
    hasItemsConforming(to: Swift.String[]): Swift.Bool;
    /**
     * @paramLabel for
     */
    itemProviders(_for: Swift.String[]): Foundation.NSItemProvider[];
}