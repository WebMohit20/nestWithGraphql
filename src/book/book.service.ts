import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './model/book.model';
import { Model } from 'mongoose';
import { CreateBookInput } from './dto/create-book-input';
import { UpdateBookInput } from './dto/update-book-input';

@Injectable()
export class BookService {
    constructor(@InjectModel(Book.name) private bookModel: Model<Book>) { }

    async createBook(input: CreateBookInput): Promise<Book> {
        const newBook = new this.bookModel(input);
        return newBook.save();
    }

    async readAllBooks(): Promise<Book[]> {
        const books = await this.bookModel.find().exec();
        return books;
    }

    async readBookById(id: string): Promise<Book> {
        const book = await this.bookModel.findById(id);

        if (!book) throw new NotFoundException('Book not found with this id' + id);

        return book;
    }

    async updateBook(input: UpdateBookInput): Promise<Book> {
        const updatedBook = await this.bookModel.findByIdAndUpdate(
            input.id,
            input
        );

        if (!updatedBook) throw new NotFoundException('Book not found for updation');

        return updatedBook;
    }

    async deleteBook(id: string): Promise<Boolean> {
        const deletedBook = await this.bookModel.findByIdAndDelete(id);

        if (!deletedBook) throw new NotFoundException('Book not found for deletion');

        return true;
    }
}
