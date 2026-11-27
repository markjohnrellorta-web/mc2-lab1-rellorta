
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

import { db } from '../firebase';
import { Note, NewNote } from '../models/note.model';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private notesRef = collection(db, 'notes');

  // =========================
  // DISPLAY / READ NOTES
  // =========================
  listNotes(): Observable<Note[]> {

    const q = query(
      this.notesRef,
      orderBy('createdAt', 'desc')
    );

    return new Observable<Note[]>((subscriber) => {

      const unsubscribe = onSnapshot(
        q,

        (snapshot) => {

          const notes = snapshot.docs.map((d) => {

            const data = d.data({
              serverTimestamps: 'estimate'
            });

            const created = data['createdAt'];

            return {
              id: d.id,
              title: data['title'] ?? '',
              body: data['body'] ?? '',
              done: data['done'] ?? false,

              createdAt:
                created instanceof Timestamp
                  ? created.toDate()
                  : null

            } as Note;

          });

          subscriber.next(notes);
        },

        (error) => {
          console.error('Error loading notes:', error);
          subscriber.error(error);
        }

      );

      return unsubscribe;

    });
  }

  // =========================
  // ADD NEW NOTE
  // =========================
  addNote(note: NewNote) {

    return addDoc(this.notesRef, {

      title: note.title.trim(),
      body: note.body.trim(),
      done: false,
      createdAt: serverTimestamp()

    });

  }

  // =========================
  // UPDATE NOTE STATUS
  // =========================
  setDone(id: string, done: boolean) {

    const noteDoc = doc(db, 'notes', id);

    return updateDoc(noteDoc, {
      done: done
    });

  }

  // =========================
  // DELETE NOTE
  // =========================
  deleteNote(id: string) {

    const noteDoc = doc(db, 'notes', id);

    return deleteDoc(noteDoc);

  }

}
