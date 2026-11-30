import { ObjectId } from 'mongodb';

export const Pelicula = {
  _id: new ObjectId(),
  nombre: '',
  géneros: [],
  anioEstreno: 0
};