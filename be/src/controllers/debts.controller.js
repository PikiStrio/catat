import { createDebt, getAllDebts, getDebtById, updateDebt, deleteDebt } from '../services/debts.service.js';

export async function createDebtController(req, res) {
  try {
    const { personName, amount, description, type } = req.body;

    if (!personName || !amount || !type) {
      return res.status(400).json({
        message: 'Nama, jumlah uang, dan jenis utang wajib diisi',
      });
    }

    if (!['debt', 'receivable'].includes(type)) {
      return res.status(400).json({
        message: 'Jenis utang tidak valid',
      });
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return res.status(400).json({
        message: 'Jumlah uang harus berupa angka positif',
      });
    }

    const newDebt = await createDebt({
      personName,
      amount,
      description,
      type,
    });

    return res.status(201).json({
      message: 'Catatan berhasil ditambahkan',
      data: newDebt,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Terjadi kesalahan pada server',
    });
  }
}

export async function getAllDebtsController(req, res) {
  try {
    const debts = await getAllDebts();

    return res.status(200).json({
      message: 'Berhasil mengambil semua catatan',
      data: debts,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Terjadi kesalahan pada server',
    });
  }
}

export async function getDebtByIdController(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'ID tidak valid',
      });
    }

    const debt = await getDebtById(id);

    if (!debt) {
      return res.status(404).json({
        message: 'Catatan tidak ditemukan',
      });
    }

    return res.status(200).json({
      message: 'Berhasil mengambil catatan',
      data: debt,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Terjadi kesalahan pada server',
    });
  }
}

export async function updateDebtController(req, res) {
  try {
    const id = Number(req.params.id);

    const { personName, amount, description, type, status } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'ID tidak valid',
      });
    }

    if (!personName || !amount || !type || !status) {
      return res.status(400).json({
        message: 'Data wajib diisi',
      });
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return res.status(400).json({
        message: 'Jumlah uang harus berupa angka positif',
      });
    }

    if (!['debt', 'receivable'].includes(type)) {
      return res.status(400).json({
        message: 'Jenis utang tidak valid',
      });
    }

    if (!['paid', 'unpaid'].includes(status)) {
      return res.status(400).json({
        message: 'Status tidak valid',
      });
    }

    const updatedDebt = await updateDebt(id, {
      personName,
      amount,
      description,
      type,
      status,
    });

    if (!updatedDebt) {
      return res.status(404).json({
        message: 'Catatan tidak ditemukan',
      });
    }

    return res.status(200).json({
      message: 'Catatan berhasil diperbarui',
      data: updatedDebt,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Terjadi kesalahan pada server',
    });
  }
}

export async function deleteDebtController(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'ID tidak valid',
      });
    }

    const deletedDebt = await deleteDebt(id);

    if (!deletedDebt) {
      return res.status(404).json({
        message: 'Catatan tidak ditemukan',
      });
    }

    return res.status(200).json({
      message: 'Catatan berhasil dihapus',
      data: deletedDebt,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Terjadi kesalahan pada server',
    });
  }
}