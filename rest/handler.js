const { randomUUID } = require("crypto")
const CarDynamoPersistence = require('../persistence/CarDynamoPersistence')

const carPersistence = new CarDynamoPersistence()

const createCar = async (event) => {
  const { modelo, color, urlImagen, precio } = JSON.parse(event.body)
  const id = randomUUID()

  let response = null

  try {
    response = await carPersistence.save(id, modelo, color, urlImagen, precio)
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify(response)
  }
}


const getCarById = async (event) => {
  const id = event.pathParameters.id
  let response = null

  try {
    response = await carPersistence.getById(id)
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    }
  }

  if (response == null) {
    return {
      statusCode: 404,
      body: JSON.stringify({ error: "Car not found." })
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify(response)
  }
}


const getCars = async (event) => {
  let response = null

  try {
    response = await carPersistence.getAll()
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify(response)
  }
}


const updateCar = async (event) => {
  const { id, modelo, color, urlImagen, precio } = JSON.parse(event.body)

  let updatedCar = null

  try {
    updatedCar = await carPersistence.update(id, modelo, color, urlImagen, precio)
  } catch (error) {
    console.log(error)
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify(updatedCar.Attributes)
  }
}


const deleteCar = async (event) => {
  const id = event.pathParameters.id
  let response = null

  try {
    response = await carPersistence.delete(id)
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    }
  }

  if (response == null) {
    return {
      statusCode: 404,
      body: JSON.stringify({ error: "Car not found." })
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify(response)
  }
}

module.exports = { createCar, getCarById, getCars, updateCar, deleteCar }