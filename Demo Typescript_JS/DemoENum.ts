enum Direction{
    Up,
    Down,
    Left,
    Right
}
function move(Direction:Direction)
{
    console.log('Moving: ${Direction[direction]}');

}
move(Direction.Left);