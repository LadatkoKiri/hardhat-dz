# hardhat-dz

Навчальний проєкт Hardhat 3 з контрактом `Counter`.

## Запуск

```bash
npm install
npx hardhat compile
npx hardhat test
```

Локальний блокчейн запускається в окремому терміналі:

```bash
npx hardhat node
```

У другому терміналі виконайте деплой:

```bash
npx hardhat ignition deploy ignition/modules/Counter.ts --network localhost
```

## PyCharm

У `.idea/runConfigurations` збережені Shell Script конфігурації:
- Run blockchain
- Compile contracts
- Deploy Counter

Вони збережені як проєктні конфігурації та запускаються через зелений трикутник.
