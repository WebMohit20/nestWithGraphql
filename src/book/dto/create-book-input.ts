import { IsNotEmpty, IsString } from "class-validator";
import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class CreateBookInput {
    @Field()
    @IsNotEmpty()
    @IsString()
    title:string;

    @Field({nullable:true})
    @IsString()
    description?:string

    @Field()
    @IsNotEmpty()
    @IsString()
    author:string;
}

