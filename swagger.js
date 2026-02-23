import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Node CRUD API',
      version: '1.0.0',
      description: 'A simple Express CRUD API with Notes management',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
      },
    ],
    tags: [
      {
        name: 'Notes',
        description: 'Notes management endpoints',
      },
      {
        name: 'Users',
        description: 'User management endpoints',
      },
      {
        name: 'Home',
        description: 'Home page endpoint',
      },
    ],
    components: {
      schemas: {
        Note: {
          type: 'object',
          required: ['title'],
          properties: {
            id: {
              type: 'integer',
              description: 'Note ID',
            },
            title: {
              type: 'string',
              description: 'Note title',
            },
            content: {
              type: 'string',
              description: 'Note content',
            },
            category: {
              type: 'string',
              enum: ['work', 'personal', 'study', 'other'],
              description: 'Note category',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js'],
};

export default swaggerJsdoc(options);
