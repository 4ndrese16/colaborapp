const User = require('./User')
const List = require('./List');
const Board = require('./Board')
const Task = require('./Task')
const Invitation = require('./Invitation');
const BoardMember = require('./BoardMember');

User.hasMany(Board, { foreignKey: 'userId', onDelete: 'CASCADE' });
Board.belongsTo(User, { foreignKey: 'userId' });

Board.hasMany(List, { foreignKey: 'boardId', onDelete: 'CASCADE' });
List.belongsTo(Board, { foreignKey: 'boardId' });

List.hasMany(Task, { foreignKey: 'listId', onDelete: 'CASCADE' });
Task.belongsTo(List, { foreignKey: 'listId' });

Invitation.belongsTo(Board, { as: 'board', foreignKey: 'boardId' });
Board.hasMany(Invitation, { as: 'invitations', foreignKey: 'boardId' });
Invitation.belongsTo(User, { as: 'inviter', foreignKey: 'inviterId' });
Invitation.belongsTo(User, { as: 'invitee', foreignKey: 'inviteeId' });

// Un board puede tener muchos miembros
Board.belongsToMany(User, { through: BoardMember, as: 'members', foreignKey: 'boardId' });
User.belongsToMany(Board, { through: BoardMember, as: 'boards', foreignKey: 'userId' });

// El owner sigue siendo el que lo creó
User.hasMany(Board, { foreignKey: 'userId', as: 'ownedBoards' });
Board.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

module.exports = { User, Board, List, Task, Invitation, BoardMember };