import prisma from "../config/prisma.js";

export const getAllTasks = () => {
  return prisma.task.findMany();
};

export const createTask = (data) => {
  return prisma.task.create({ data });
};

export const updateTaskById = async (id, data) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return null;

  return prisma.task.update({
    where: { id },
    data,
  });
};

export const deleteTaskById = async (id) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return null;

  await prisma.task.delete({ where: { id } });
  return true;
};
