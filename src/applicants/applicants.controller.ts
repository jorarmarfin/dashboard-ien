import { Controller, Get } from '@nestjs/common';

@Controller('applicants')
export class ApplicantsController {

  @Get()
  getApplicants() {
    return [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' }
    ];
  }

}
