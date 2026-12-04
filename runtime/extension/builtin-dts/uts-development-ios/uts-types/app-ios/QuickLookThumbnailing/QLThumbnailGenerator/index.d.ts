export * from "./Request"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';

/**
 * An object that generates thumbnail images based on provided requirements.
 */
export class QLThumbnailGenerator extends ObjectiveC.NSObject{
    /**
     * The singleton thumbnail generator instance.
     */
    static shared: QuickLookThumbnailing.QLThumbnailGenerator
    /**
     * Generates the best possible thumbnail representation for a file and calls a handler upon completion.
     * @paramLabel for
     * @paramLabel completion
     */
    generateBestRepresentation(_for: QuickLookThumbnailing.QLThumbnailGenerator.Request, completion: (param0: [QuickLookThumbnailing.QLThumbnailRepresentation, Error])=> void): void;
    /**
     * Generates the best possible thumbnail representation for a file and calls a handler upon completion.
     * @paramLabel for
     */
    generateBestRepresentation(_for: QuickLookThumbnailing.QLThumbnailGenerator.Request): QuickLookThumbnailing.QLThumbnailRepresentation;
    /**
     * Generates various thumbnail representations for a file and calls the update handler for each thumbnail representation.
     * @paramLabel for
     * @paramLabel update
     */
    generateRepresentations(_for: QuickLookThumbnailing.QLThumbnailGenerator.Request, update: (param0: [QuickLookThumbnailing.QLThumbnailRepresentation, QuickLookThumbnailing.QLThumbnailRepresentation.RepresentationType, Error])=> void): void;
    /**
     * Cancels the generation of a thumbnail for a given request.
     * @paramLabel _
     */
    cancel(param1: QuickLookThumbnailing.QLThumbnailGenerator.Request): void;
    /**
     * Saves the best representation of thumbnail for a specific request to the specified URL.
     * @paramLabel for
     * @paramLabel to
     * @paramLabel contentType
     * @paramLabel completion
     */
    saveBestRepresentation(_for: QuickLookThumbnailing.QLThumbnailGenerator.Request, to: Foundation.URL, contentType: Swift.String, completion: (param0: (Error))=> void): void;
    /**
     * Saves the best representation of thumbnail for a specific request to the specified URL.
     * @paramLabel for
     * @paramLabel to
     * @paramLabel contentType
     */
    saveBestRepresentation(_for: QuickLookThumbnailing.QLThumbnailGenerator.Request, to: Foundation.URL, contentType: Swift.String): void;
    constructor();
}