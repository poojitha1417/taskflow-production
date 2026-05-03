const prisma = require('../utils/prisma');
const { z } = require('zod');

const projectSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
});

exports.createProject = async (req, res) => {
  try {
    const validatedData = projectSchema.parse(req.body);
    
    const project = await prisma.project.create({
      data: {
        ...validatedData,
        members: {
          create: {
            userId: req.user.id,
          },
        },
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
        },
      },
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: {
        members: {
          some: {
            userId: req.user.id,
          },
        },
      },
      include: {
        _count: {
          select: { tasks: true, members: true },
        },
      },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
        },
        tasks: {
          include: {
            assignee: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Check if user is member
    const isMember = project.members.some(m => m.userId === req.user.id);
    if (!isMember && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addMember = async (req, res) => {
  try {
    const { email } = req.body;
    const userToAdd = await prisma.user.findUnique({ where: { email } });

    if (!userToAdd) {
      return res.status(404).json({ error: 'User not found' });
    }

    const member = await prisma.projectMember.create({
      data: {
        projectId: req.params.id,
        userId: userToAdd.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    res.status(201).json(member);
  } catch (error) {
    res.status(400).json({ error: 'User already a member or invalid request' });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await prisma.project.delete({
      where: { id: req.params.id },
    });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
