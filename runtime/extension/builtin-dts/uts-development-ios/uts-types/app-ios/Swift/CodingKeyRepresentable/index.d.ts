import * as Swift from 'Swift';

export interface CodingKeyRepresentable{
    codingKey: Swift.CodingKey
    /**
     * @paramLabel codingKey
     */
    constructor<CodingKeyRepresentable, T>(codingKey: T);
}