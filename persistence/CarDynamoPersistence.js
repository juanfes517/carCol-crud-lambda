const { DynamoDBClient } = require("@aws-sdk/client-dynamodb")
const { DynamoDBDocumentClient, PutCommand, GetCommand, ScanCommand, UpdateCommand, DeleteCommand } = require("@aws-sdk/lib-dynamodb")

class CarDynamoPersistence {

  constructor() {
    this.dynamodb = DynamoDBDocumentClient.from(
      new DynamoDBClient({ region: "us-east-2" })
    )
  }

  async save(id, modelo, color, urlImagen, precio) {
    const newCar = {
      id,
      modelo,
      color,
      urlImagen,
      precio
    }

    try {
      await this.dynamodb.send(new PutCommand({
        TableName: process.env.DB_TABLE,
        Item: newCar
      }))

      return newCar
    } catch (error) {
      throw error
    }
  }

  async getById(id) {
    try {
      const result = await this.dynamodb.send(new GetCommand({
        TableName: process.env.DB_TABLE,
        Key: { id }
      }))

      return result.Item ?? null
    } catch (error) {
      throw error
    }
  }

  async getAll() {
    try {
      const result = await this.dynamodb.send(new ScanCommand({
        TableName: process.env.DB_TABLE
      }))

      return result.Items
    } catch (error) {
      throw error
    }
  }

  async update(id, modelo, color, urlImagen, precio) {
    try {
      const updatedCar = await this.dynamodb.send(new UpdateCommand({
        TableName: process.env.DB_TABLE,
        Key: { id },
        UpdateExpression: "set modelo = :modelo, color = :color, urlImagen = :urlImagen, precio = :precio",
        ExpressionAttributeValues: {
          ":modelo": modelo,
          ":color": color,
          ":urlImagen": urlImagen,
          ":precio": precio,
        },
        ReturnValues: "ALL_NEW"
      }))

      return updatedCar
    } catch (error) {
      throw error
    }
  }

  async delete(id) {
    try {
      const result = await this.dynamodb.send(new DeleteCommand({
        TableName: process.env.DB_TABLE,
        Key: { id },
        ReturnValues: "ALL_OLD"
      }))

      return result.Attributes ?? null
    } catch (error) {
      throw error
    }
  }
}


module.exports = CarDynamoPersistence