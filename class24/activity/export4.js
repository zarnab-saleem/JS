export function randomnum(strtnum , endnum)
{
       let result = Math.floor(Math.random() * (endnum - strtnum + 1)) + strtnum;
    return result;
}