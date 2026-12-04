import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Intents from 'Intents';

export class INStartPhotoPlaybackIntent extends Intents.INIntent{
    /**
     * @paramLabel dateCreated
     * @paramLabel locationCreated
     * @paramLabel albumName
     * @paramLabel searchTerms
     * @paramLabel includedAttributes
     * @paramLabel excludedAttributes
     * @paramLabel peopleInPhoto
     */
    constructor(dateCreated: Intents.INDateComponentsRange, locationCreated: CoreLocation.CLPlacemark, albumName: Swift.String, searchTerms: Swift.String[], includedAttributes: Intents.INPhotoAttributeOptions, excludedAttributes: Intents.INPhotoAttributeOptions, peopleInPhoto: Intents.INPerson[]);
    dateCreated: Intents.INDateComponentsRange
    locationCreated: CoreLocation.CLPlacemark
    albumName: Swift.String
    searchTerms: Swift.String[]
    searchTermsOperator: Intents.INConditionalOperator
    includedAttributes: Intents.INPhotoAttributeOptions
    excludedAttributes: Intents.INPhotoAttributeOptions
    peopleInPhoto: Intents.INPerson[]
    peopleInPhotoOperator: Intents.INConditionalOperator
    constructor();
}