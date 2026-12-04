export * from "./Image"

import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';
import * as Foundation from 'Foundation';

export class DisplayRepresentation{
    title: Foundation.LocalizedStringResource
    subtitle: Foundation.LocalizedStringResource
    image: AppIntents.DisplayRepresentation.Image
    /**
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel image
     */
    constructor(title: Foundation.LocalizedStringResource, subtitle: Foundation.LocalizedStringResource, image: AppIntents.DisplayRepresentation.Image);
    /**
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
}