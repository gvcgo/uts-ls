import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INImageNoteContent extends Intents.INNoteContent{
    /**
     * @paramLabel image
     */
    constructor(image: Intents.INImage);
    image: Intents.INImage
    constructor();
}