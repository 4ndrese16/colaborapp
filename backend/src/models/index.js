const User = require('./User')
const List = require('./List');
const Board = require('./Board')
const Task = require('./Task')
const Invitation = require('./Invitation');

User.hasMany(Board, { foreignKey: 'userId', onDelete: 'CASCADE' });
Board.belongsTo(User, { foreignKey: 'userId' });

Board.hasMany(List, { foreignKey: 'boardId', onDelete: 'CASCADE' });
List.belongsTo(Board, { foreignKey: 'boardId' });

List.hasMany(Task, { foreignKey: 'listId', onDelete: 'CASCADE' });
Task.belongsTo(List, { foreignKey: 'listId' });

Invitation.belongsTo(Board, { foreignKey: 'boardId' });
Invitation.belongsTo(User, { as: 'inviter', foreignKey: 'inviterId' });
Invitation.belongsTo(User, { as: 'invitee', foreignKey: 'inviteeId' });

module.exports = { User, Board, List, Task, Invitation };