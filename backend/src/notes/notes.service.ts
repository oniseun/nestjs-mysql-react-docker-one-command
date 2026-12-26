import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNoteDto } from './dto/create-note.dto.js';
import { Note } from './entities/note.entity.js';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private readonly notes: Repository<Note>,
  ) {}

  findAll(): Promise<Note[]> {
    return this.notes.find({ order: { createdAt: 'DESC' } });
  }

  create(dto: CreateNoteDto): Promise<Note> {
    return this.notes.save(this.notes.create(dto));
  }
}
