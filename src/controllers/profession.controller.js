const { Profession, SubProfession } = require('../models/profession.model');

exports.createProfession = async (req, res) => {
  try {
    const { name, description } = req.body;

    const profession = await Profession.create({
      name,
      description,
      createdBy: req.user._id
    });

    res.status(201).json({
      status: 'success',
      data: {
        profession
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.addSubProfession = async (req, res) => {
  try {
    const { name, description, professionId } = req.body;

    const subProfession = await SubProfession.create({
      name,
      description,
      profession: professionId,
      createdBy: req.user._id
    });

    res.status(201).json({
      status: 'success',
      data: {
        subProfession
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getAllProfessions = async (req, res) => {
  try {
    const professions = await Profession.find({ isActive: true });

    res.status(200).json({
      status: 'success',
      results: professions.length,
      data: {
        professions
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getSubProfessions = async (req, res) => {
  try {
    const { professionId } = req.params;

    const subProfessions = await SubProfession.find({
      profession: professionId,
      isActive: true
    });

    res.status(200).json({
      status: 'success',
      results: subProfessions.length,
      data: {
        subProfessions
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};