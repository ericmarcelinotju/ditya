import { ProjectStatus } from 'src/constant/enum';

export const projects = [
  {
    code: 'PRJ001',
    name: 'Project 01',
    description: '',
    status: ProjectStatus.INITIATE,
    source: 'cold_call',
    user_username: 'admin',
    client_code: 'C001',
    updates: [
      {
        status: ProjectStatus.INITIATE,
        date: '08 September 2023',
        note: '',
        user_username: 'admin',
      },
    ],
    tasks: [
      {
        name: 'asdasd',
        description: 'description',
        date: '07 September 2023',
        attendees: ['asdasd', 'asdasd'],
        picture: 'asdasd',
        attachment: 'asdasd',
        isFinish: true,
      },
    ],
  },
  {
    code: 'PRJ002',
    name: 'Project 02',
    description: '',
    status: ProjectStatus.QUOTATION,
    source: 'partner',
    user_username: 'admin',
    client_code: 'C002',
    updates: [
      {
        status: ProjectStatus.INITIATE,
        date: '06 September 2023',
        note: '',
        user_username: 'admin',
      },
      {
        status: ProjectStatus.QUALIFICATION,
        date: '07 September 2023',
        note: '',
        user_username: 'admin',
      },
      {
        status: ProjectStatus.LEAD,
        date: '08 September 2023',
        note: '',
        user_username: 'admin',
      },
      {
        status: ProjectStatus.QUOTATION,
        date: '09 September 2023',
        note: '',
        user_username: 'super',
      },
    ],
    tasks: [
      {
        name: 'asdasd',
        description: 'description',
        date: '07 September 2023',
        attendees: ['asdasd', 'asdasd'],
        picture: 'asdasd',
        attachment: 'asdasd',
        isFinish: true,
      },
    ],
  },
  {
    code: 'PRJ003',
    name: 'Project 03',
    description: '',
    status: ProjectStatus.LOST,
    source: 'advertisement',
    user_username: 'admin',
    client_code: 'C002',
    updates: [
      {
        status: ProjectStatus.INITIATE,
        date: '07 September 2023',
        note: '',
        user_username: 'admin',
      },
      {
        status: ProjectStatus.LOST,
        date: '08 September 2023',
        note: 'Client menolak tawaran',
        user_username: 'super',
      },
    ],
    costs: [
      {
        name: 'pulsa',
        description: 'biaya telfon',
        date: '07 September 2023',
      },
    ],
    tasks: [
      {
        name: 'asdasd',
        description: 'description',
        date: '07 September 2023',
        attendees: ['asdasd', 'asdasd'],
        picture: 'asdasd',
        attachment: 'asdasd',
        isFinish: true,
      },
    ],
  },
];
