import { ObjectId } from 'mongodb';
import { client, dbName } from '../common/db.js';
import { Pelicula } from './pelicula.js';

const peliculaCollection = client.db(dbName).collection('peliculas');

export async function handleInsertPeliculaRequest(req, res) {
  const nuevaPelicula = {
    nombre: req.body.nombre ?? Pelicula.nombre,
    géneros: req.body.géneros ?? Pelicula.géneros,
    anioEstreno: req.body.anioEstreno ?? Pelicula.anioEstreno
  };

  peliculaCollection
    .insertOne(nuevaPelicula)
    .then((resultado) => {
      res.status(201).json({
        mensaje: 'Película registrada correctamente',
        id: resultado.insertedId
      });
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al insertar la película',
        detalle: error.message
      });
    });
}

export async function handleGetPeliculasRequest(req, res) {
  peliculaCollection
    .find({})
    .toArray()
    .then((peliculas) => {
      res.status(200).json(peliculas);
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al obtener las películas',
        detalle: error.message
      });
    });
}

export async function handleGetPeliculaByIdRequest(req, res) {
  let objectId;
  try {
    objectId = new ObjectId(req.params.id);
  } catch (error) {
    return res.status(400).json({ error: 'Id mal formado' });
  }

  peliculaCollection
    .findOne({ _id: objectId })
    .then((pelicula) => {
      if (!pelicula) {
        return res.status(404).json({ error: 'Película no encontrada' });
      }
      res.status(200).json(pelicula);
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al consultar la película',
        detalle: error.message
      });
    });
}

export async function handleUpdatePeliculaByIdRequest(req, res) {
  let objectId;
  try {
    objectId = new ObjectId(req.params.id);
  } catch (error) {
    return res.status(400).json({ error: 'Id mal formado' });
  }

  const camposActualizados = {
    $set: {
      ...(req.body.nombre !== undefined && { nombre: req.body.nombre }),
      ...(req.body.géneros !== undefined && { géneros: req.body.géneros }),
      ...(req.body.anioEstreno !== undefined && { anioEstreno: req.body.anioEstreno })
    }
  };

  peliculaCollection
    .updateOne({ _id: objectId }, camposActualizados)
    .then((resultado) => {
      if (resultado.matchedCount === 0) {
        return res.status(404).json({ error: 'Película no encontrada' });
      }
      res.status(200).json({
        mensaje: 'Película actualizada correctamente',
        modificados: resultado.modifiedCount
      });
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al actualizar la película',
        detalle: error.message
      });
    });
}

export async function handleDeletePeliculaByIdRequest(req, res) {
  let objectId;
  try {
    objectId = new ObjectId(req.params.id);
  } catch (error) {
    return res.status(400).json({ error: 'Id mal formado' });
  }

  peliculaCollection
    .deleteOne({ _id: objectId })
    .then((resultado) => {
      if (resultado.deletedCount === 0) {
        return res.status(404).json({ error: 'Película no encontrada' });
      }
      res.status(200).json({
        mensaje: 'Película eliminada correctamente',
        eliminados: resultado.deletedCount
      });
    })
    .catch((error) => {
      res.status(500).json({
        error: 'Error al eliminar la película',
        detalle: error.message
      });
    });
}