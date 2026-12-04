import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class JointsSelector{
    ignoredJoints: CreateMLComponents.JointKey[]
    selectedJoints: CreateMLComponents.JointKey[]
    /**
     * @paramLabel ignoredJoints
     */
    constructor(ignoredJoints: CreateMLComponents.JointKey[]);
    /**
     * @paramLabel selectedJoints
     */
    constructor(selectedJoints: CreateMLComponents.JointKey[]);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CreateMLComponents.Pose, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.Pose;
    debugDescription: Swift.String
}