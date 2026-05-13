import { Segments, Joi } from "celebrate";
import { isValidObjectId } from "mongoose";

export const getStudentsSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1),
    perPage: Joi.number().integer().min(5).max(10),
    gender: Joi.string().valid("male", "female", "other"),
    minAvgMark: Joi.number().positive(),
    minAge: Joi.number().integer().min(6).max(85),
    search: Joi.string().trim().allow(""),
  }),
};

export const createStudentSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(3).max(50).required(),
    age: Joi.number().integer().min(6).max(85).required(),
    onDuty: Joi.boolean(),
    avgMark: Joi.number().min(1).max(15).required(),
    gender: Joi.string().valid("male", "female", "other").required(),
  }),
};

// Якщо все добре, ID валідний, повернути сам ID
// Якщо все погано, ID не валідний, повернути helpers.message("SUPER BAD ID!!!")
// isValidObjectId(value) > true/false
const objectIdValidator = (value, helpers) => {
  if (isValidObjectId(value)) {
    return value;
  }
  return helpers.message("Invalid student id!");
};

export const studentIdParamSchema = {
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
};

export const updateStudentSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(3).max(50),
    age: Joi.number().integer().min(6).max(85),
    onDuty: Joi.boolean(),
    avgMark: Joi.number().min(1).max(15),
    gender: Joi.string().valid("male", "female", "other"),
  }).min(1),
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
};
