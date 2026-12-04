import * as Foundation from 'Foundation';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export interface MDLAssetResolver<MDLAssetResolver> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    canResolveAssetNamed<MDLAssetResolver>(param1: Swift.String): Swift.Bool;
    /**
     * @paramLabel _
     */
    resolveAssetNamed<MDLAssetResolver>(param1: Swift.String): Foundation.URL;
}