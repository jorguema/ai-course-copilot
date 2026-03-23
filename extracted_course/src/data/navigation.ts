export interface Lesson {
  id: string;
  title: string;
  slug: string;
  description: string;
}

export interface Module {
  id: string;
  title: string;
  slug: string;
  description: string;
  lessons: Lesson[];
}

export const modules: Module[] = [
  {
    id: '1',
    title: 'How to Fry Potatoes',
    slug: 'fry-potatoes',
    description: 'Master the fundamentals of properly frying potatoes for the perfect tortilla base.',
    lessons: [
      {
        id: '1.1',
        title: 'Selecting and Preparing Your Potatoes',
        slug: 'selecting-preparing-potatoes',
        description: 'Learn how to choose the right potatoes and prepare them for frying.',
      },
      {
        id: '1.2',
        title: 'The Frying Process',
        slug: 'frying-process',
        description: 'Understand the optimal temperature, timing, and technique for frying potatoes.',
      },
      {
        id: '1.3',
        title: 'Adding Onions and Final Seasoning',
        slug: 'onions-seasoning',
        description: 'Add the perfect ratio of onions and seasonings to complete your fried potatoes.',
      },
    ],
  },
  {
    id: '2',
    title: 'How to Prepare the Eggs',
    slug: 'prepare-eggs',
    description: 'Learn the essential techniques for selecting and preparing eggs for your tortilla.',
    lessons: [
      {
        id: '2.1',
        title: 'Selecting and Beating Eggs',
        slug: 'selecting-beating-eggs',
        description: 'Discover how to choose fresh eggs and achieve the perfect egg mixture for binding.',
      },
      {
        id: '2.2',
        title: 'Combining Potatoes and Eggs',
        slug: 'combining-potatoes-eggs',
        description: 'Master the technique of folding potatoes into eggs to create a uniform mixture.',
      },
    ],
  },
  {
    id: '3',
    title: 'How to Assemble and Cook the Tortilla',
    slug: 'assemble-cook-tortilla',
    description: 'Complete your tortilla with expert assembly and cooking techniques.',
    lessons: [
      {
        id: '3.1',
        title: 'Cooking the Base and Bottom Half',
        slug: 'cooking-base-bottom-half',
        description: 'Learn how to establish a perfect golden base and cook the bottom half of your tortilla.',
      },
      {
        id: '3.2',
        title: 'The Flip: Transferring with a Plate',
        slug: 'flip-transfer-plate',
        description: 'Master the technique of flipping your tortilla using a plate for a beautiful presentation.',
      },
      {
        id: '3.3',
        title: 'Final Cooking and Rest',
        slug: 'final-cooking-rest',
        description: 'Complete your tortilla with final cooking and proper resting time for best results.',
      },
    ],
  },
];
