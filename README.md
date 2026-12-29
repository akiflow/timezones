# @akiflow/timezones

This package is based on [@vvo/tzdb](https://github.com/vvo/tzdb) by Vincent Voyer. It also includes a set of abbreviations & aliases for backwards compatibility and some additional improvements. 
It is currently used across Akiflow products.

## Usage

### Install
```bash
npm install @akiflow/timezones
# or
yarn add @akiflow/timezones
```

### Usage
```js
// es module
import { Timezones } from '@akiflow/timezones'
// OR commonjs
// const { Timezones } = require('@akiflow/timezones')

// initialize time zones
Timezones.init()

// get list of time zones 
Timezones.instance.getTimezones()
```

### Abbreviations only

Import the table directly to look up an IANA time zone without loading
`Timezones`, Luxon or `@vvo/tzdb`.

```js
import { abbreviations } from '@akiflow/timezones/abbreviations'
// CommonJS: const { abbreviations } = require('@akiflow/timezones/abbreviations')

abbreviations['Europe/Berlin'] // { default: 'cet', dst: 'cest' }
abbreviations['Asia/Bangkok'] // { default: 'ict' }
```

Each entry has a `default` abbreviation and an optional `dst` abbreviation
for daylight saving time. Values are lowercase. An unknown zone returns
`undefined`. The table does not calculate whether a date is in daylight saving time.

### Requirements
- [luxon](https://github.com/moment/luxon/) >= 2.4.0

### Contributing
Feel free to open an issue, if you find any.


### License
This package and [@vvo/tzdb](https://github.com/vvo/tzdb) are licensed under [MIT License](LICENSE).
