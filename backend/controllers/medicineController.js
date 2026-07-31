import db from '../config/db.js'

export const getMedicines = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, name, type, manufacturer, price, genericName, genericPrice, savings, description, dosage, availability FROM medicines`
    )
    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch medicines' })
  }
}

export const getMedicine = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, name, type, manufacturer, price, genericName, genericPrice, savings, description, dosage, composition, uses, sideEffects, aiRecommendation, pharmacies, availability FROM medicines WHERE id = ?`,
      [req.params.id]
    )

    const medicine = rows[0]

    if (!medicine) {
      res.status(404).json({ message: 'Medicine not found' })
      return
    }

    res.json(medicine)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch medicine' })
  }
}

export const createMedicine = async (req, res) => {
  try {
    const {
      name,
      type,
      manufacturer,
      price,
      genericName,
      genericPrice,
      savings,
      description,
      dosage,
      composition,
      uses,
      sideEffects,
      aiRecommendation,
      pharmacies,
      availability,
    } = req.body

    const [result] = await db.query(
      `INSERT INTO medicines (name, type, manufacturer, price, genericName, genericPrice, savings, description, dosage, composition, uses, sideEffects, aiRecommendation, pharmacies, availability)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        type,
        manufacturer,
        price,
        genericName,
        genericPrice,
        savings,
        description,
        dosage,
        JSON.stringify(composition || []),
        uses,
        JSON.stringify(sideEffects || []),
        aiRecommendation,
        JSON.stringify(pharmacies || []),
        availability ? 1 : 0,
      ]
    )

    const [newRows] = await db.query('SELECT * FROM medicines WHERE id = ?', [result.insertId])
    res.status(201).json(newRows[0])
  } catch (error) {
    console.error(error)
    res.status(400).json({ message: 'Invalid medicine payload' })
  }
}
