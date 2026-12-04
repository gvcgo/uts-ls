import Class from '../../../../java/lang/Class';
import Callback from '../../../../javax/security/auth/callback/Callback';
import Serializable from '../../../../java/io/Serializable';
export default class PasswordCallback implements Callback, Serializable {
    public static class: Class<PasswordCallback>;
    public constructor(param0: string, param1: boolean);
    public isEchoOn(): boolean;
    public getPassword(): string[];
    public clearPassword(): void;
    public getPrompt(): string;
    public setPassword(param0: string[]): void;
}
