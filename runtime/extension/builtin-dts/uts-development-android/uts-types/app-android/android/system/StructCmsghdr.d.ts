import Class from '../../java/lang/Class';
export default class StructCmsghdr {
    public static class: Class<StructCmsghdr>;
    public cmsg_data: number[];
    public cmsg_type: number;
    public cmsg_level: number;
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: number, param1: number, param2: number[]);
}
