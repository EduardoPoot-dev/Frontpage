
import { prisma } from '../lib/prisma';
import data from './seed';

async function main() {
    await prisma.categoy.createMany({
        data
    })

    console.log('seed executed correctly')
}

(() => {
    main()
})()