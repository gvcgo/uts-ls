export * from "./DisplayStyle"
export * from "./AncestorRepresentation"

import * as Swift from 'Swift';
import * as Any from 'Any';

/**
 * A representation of the substructure and display style of an instance of
 
any type.
 */
export class Mirror{
    /**
     * The static type of the subject being reflected.
     */
    subjectType: Any.Type
    /**
     * A collection of 
 elements describing the structure of the
 
reflected subject.
     */
    children: Swift.AnyCollection
    /**
     * A suggested display style for the reflected subject.
     */
    displayStyle: Swift.Mirror.DisplayStyle
    /**
     * Creates a mirror that reflects on the given instance.
     * @paramLabel reflecting
     */
    constructor(reflecting: any);
    /**
     * Creates a mirror that reflects on the given instance.
     * @paramLabel _
     * @paramLabel children
     * @paramLabel displayStyle
     * @paramLabel ancestorRepresentation
     */
    constructor<Subject, C, C.Element == (label, value>(param1: Subject, children: C, displayStyle: Swift.Mirror.DisplayStyle, ancestorRepresentation: Swift.Mirror.AncestorRepresentation);
    /**
     * Creates a mirror that reflects on the given instance.
     * @paramLabel _
     * @paramLabel unlabeledChildren
     * @paramLabel displayStyle
     * @paramLabel ancestorRepresentation
     */
    constructor<Subject, C>(param1: Subject, unlabeledChildren: C, displayStyle: Swift.Mirror.DisplayStyle, ancestorRepresentation: Swift.Mirror.AncestorRepresentation);
    /**
     * Creates a mirror that reflects on the given instance.
     * @paramLabel _
     * @paramLabel children
     * @paramLabel displayStyle
     * @paramLabel ancestorRepresentation
     */
    constructor<Subject>(param1: Subject, children: Swift.KeyValuePairs<Swift.String, any>, displayStyle: Swift.Mirror.DisplayStyle, ancestorRepresentation: Swift.Mirror.AncestorRepresentation);
    /**
     * A mirror of the subject’s superclass, if one exists.
     */
    superclassMirror: Swift.Mirror
    /**
     * Returns a specific descendant of the reflected subject, or 
 if no
 
such descendant exists.
     * @paramLabel _
     * @paramLabel _
     */
    descendant(param1: Swift.MirrorPath, param2: Swift.MirrorPath[]): any;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}