import { ObjectId } from 'mongodb';
import { client, dbName } from '../common/db.js';
import { Actor } from './actor.js';

const db = client.db(dbName);
const actorCollection = db.collection('actores');
const peliculaCollection = db.collection('peliculas');

export async function handleInsertActorRequest(req, res) {
  const nombrePelicula = req.body.nombrePelicula ?? req.body.pelicula;

  if (!nombrePelicula) {
    return res.status(400).json({
      error: 'Debe indicar el nombre de la película para validar su existencia'
    });
  }

  peliculaCollection
    .findOne({ nombre: nombrePelicula })
    .then((peliculaEncontrada) => {
      if (!peliculaEncontrada) {
        return res.status(404).json({
          error: 'La película indicada no existe en la colección de películas'
        });
      }

      const nuevoActor = {
        idPelicula: peliculaEncontrada._id.toString(),
        nombre: req.body.nombre ?? Actor.nombre,
        edad: req.body.edad ?? Actor.edad,
        estaRetirado: req.body.estaRetirado ?? Actor.estaRetirado,
        premios: req.body.premios ?? Actor.premios
      };

      return actorCollection.insertOne(nuevoActor).then((resultado) => {
        res.status(201).json({
          mensaje: 'Actor registrado correctamente',
          id: resultado.insertedId,
          idPelicula: nuevoActor.idPelicula
        });
      });
    })
    .catch((error) => {
      if (!res.headersSent) {
        res.status(500).json({
          error: 'Error al registrar el actor',
          detalle: error.message
        });
      }
    });
}

export async function handleGetActoresRequest(req, res) {
  actorCollection
    .find({})
    .toArray()
    .then((actores) => {
      res.status(200).json(actores);
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al obtener los actores',
        detalle: error.message
      });
    });
}

export async function handleGetActorByIdRequest(req, res) {
  let objectId;
  try {
    objectId = new ObjectId(req.params.id);
  } catch (error) {
    return res.status(400).json({ error: 'Id mal formado' });
  }

  actorCollection
    .findOne({ _id: objectId })
    .then((actor) => {
      if (!actor) {
        return res.status(404).json({ error: 'Actor no encontrado' });
      }
      res.status(200).json(actor);
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al consultar el actor',
        detalle: error.message
      });
    });
}

export async function handleGetActoresByPeliculaIdRequest(req, res) {
  const peliculaIdParam = req.params.pelicula ?? req.params.id;

  try {
    new ObjectId(peliculaIdParam);
  } catch (error) {
    return res.status(400).json({ error: 'Id de película mal formado' });
  }

  actorCollection
    .find({ idPelicula: peliculaIdParam })
    .toArray()
    .then((actores) => {
      res.status(200).json(actores);
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al obtener los actores de la película',
        detalle: error.message
      });
    });
}