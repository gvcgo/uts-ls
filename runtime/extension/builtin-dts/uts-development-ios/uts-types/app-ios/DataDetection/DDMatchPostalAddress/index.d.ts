import * as ObjectiveC from 'ObjectiveC';
import * as DataDetection from 'DataDetection';
import * as Swift from 'Swift';

export class DDMatchPostalAddress extends DataDetection.DDMatch{
    street: Swift.String
    city: Swift.String
    state: Swift.String
    postalCode: Swift.String
    country: Swift.String
}