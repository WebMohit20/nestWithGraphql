import { PartialType, Field, ID, InputType } from "@nestjs/graphql";
import { IsNotEmpty } from "class-validator";
import { CreateBookInput } from "./create-book-input";

@InputType()
export class UpdateBookInput extends PartialType(CreateBookInput) {
    @Field(()=>ID)
    @IsNotEmpty()
    id:string;
}
