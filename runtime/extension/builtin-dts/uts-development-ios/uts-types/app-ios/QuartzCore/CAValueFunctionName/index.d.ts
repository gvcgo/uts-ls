import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAValueFunctionName{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A value function that rotates by the input value, in radians, around the x-axis. This value function expects a single input value.
     */
    static rotateX: QuartzCore.CAValueFunctionName
    /**
     * A value function that rotates by the input value, in radians, around the y-axis. This value function expects a single input value.
     */
    static rotateY: QuartzCore.CAValueFunctionName
    /**
     * A value function that rotates by the input value, in radians, around the z-axis. This value function expects a single input value.
     */
    static rotateZ: QuartzCore.CAValueFunctionName
    /**
     * A value function scales by the input value along all three axis. Animations using this value transform function must provide animation values in an 
 of three 
 instances that specify the (x, y, z) scale values.
     */
    static scale: QuartzCore.CAValueFunctionName
    /**
     * A value function scales by the input value along the x-axis. Animations referencing this value transform function must provide a single animation value.
     */
    static scaleX: QuartzCore.CAValueFunctionName
    /**
     * A value function scales by the input value along the y-axis. Animations referencing this value function must provide a single animation value.
     */
    static scaleY: QuartzCore.CAValueFunctionName
    /**
     * A value function that scales by the input value along the z-axis. Animations referencing this value function must provide a single animation value.
     */
    static scaleZ: QuartzCore.CAValueFunctionName
    /**
     * A value function that translates by the input values along all three axis. Animations using this value transform function must provide animation values in an 
 of three 
 instances that specify the (x, y, z) translate values.
     */
    static translate: QuartzCore.CAValueFunctionName
    /**
     * A value function translates by the input value along the x-axis. Animations referencing this value function must provide a single input value.
     */
    static translateX: QuartzCore.CAValueFunctionName
    /**
     * A value function translates by the input value along the y-axis. Animations referencing this value function must provide a single input value.
     */
    static translateY: QuartzCore.CAValueFunctionName
    /**
     * A value function translates by the input value along the z-axis. Animations referencing this value function must provide a single input value.
     */
    static translateZ: QuartzCore.CAValueFunctionName
}