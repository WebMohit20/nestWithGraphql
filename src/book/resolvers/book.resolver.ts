import { Query, Args, Mutation, Resolver } from '@nestjs/graphql';
import { Book } from '../model/book.model';
import { BookService } from '../book.service';
import { CreateBookInput } from '../dto/create-book-input';
import { UpdateBookInput } from '../dto/update-book-input';

@Resolver(() => Book)
export class BookResolver {
    constructor(private readonly bookService: BookService) { }

    @Query(
        () => [Book],
        { name: 'getAllBooks' }
    )
    async getAllBooks() {
        return this.bookService.readAllBooks();
    }

    @Query(
        () => Book,
        { name: 'getBookById' }
    )
    async getBookById(
        @Args(
            'id',
            { type: () => String }
        ) id: string
    ) {
        return this.bookService.readBookById(id);
    }

    @Mutation(
        () => Book
    )
    async createBook(
        @Args(
            'input'
        ) input: CreateBookInput
    ) {
        return this.bookService.createBook(input);
    }

    @Mutation(
        () => Book
    )
    async updateBook(
        @Args(
            'input'
        ) input: UpdateBookInput
    ) {
        return this.bookService.updateBook(input);
    }

    @Mutation(
        () => Book
    )
    async deleteBook(
        @Args(
            'id',
            { type: () => String }
        ) id: string
    ) {
        return this.bookService.deleteBook(id);
    }
}
